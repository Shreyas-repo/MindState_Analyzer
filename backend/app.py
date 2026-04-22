import traceback
import os
from flask import Flask, jsonify, render_template, request, make_response, session
import pickle
import numpy as np
from flask_session import Session
from flask_sqlalchemy import SQLAlchemy
import datetime
from flask_cors import CORS, cross_origin
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Load ML models
try:
    model2 = pickle.load(open('reg_model.pkl', 'rb'))
    print("✓ Mental health model loaded")
except FileNotFoundError:
    print("⚠ reg_model.pkl not found. Run: python generate_models.py")
    model2 = None

try:
    model = pickle.load(open('model.pkl', 'rb'))
    print("✓ Disease prediction model loaded")
except FileNotFoundError:
    print("⚠ model.pkl not found. Will skip disease prediction")
    model = None

# Flask configuration
app = Flask(__name__)
app.config['CORS_HEADERS'] = 'Content-Type'

os.environ['OAUTHLIB_INSECURE_TRANSPORT'] = '1'

# Database configuration
instance_path = os.path.join(os.path.dirname(__file__), 'instance')
if not os.path.exists(instance_path):
    os.makedirs(instance_path)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(instance_path, 'session.db')
app.config['SQLALCHEMY_BINDS'] = {
    'users': 'sqlite:///' + os.path.join(instance_path, 'users.db'),
    'reports': 'sqlite:///' + os.path.join(instance_path, 'reports.db')
}
app.config['TEMPLATES_AUTO_RELOAD'] = True
app.config['SESSION_TYPE'] = 'sqlalchemy'
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-key-change-in-production-12345')
app.config['PERMANENT_SESSION_LIFETIME'] = datetime.timedelta(hours=8)
app.jinja_env.add_extension('jinja2.ext.do')

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

db = SQLAlchemy(app)
db.app = app
app.config['SESSION_SQLALCHEMY'] = db
app.config['SESSION_TYPE'] = 'sqlalchemy'
sess = Session(app)


class user(db.Model):
    __bind_key__ = 'users'
    email = db.Column(db.String(100), primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    passwd = db.Column(db.String(100), nullable=False)
    state = db.Column(db.String(100))
    age= db.Column(db.Float)
    gender = db.Column(db.Boolean)
    jan = db.Column(db.String(100))
    feb = db.Column(db.String(100))
    mar = db.Column(db.String(100))
    apr = db.Column(db.String(100))
    may = db.Column(db.String(100))
    jun = db.Column(db.String(100))
    jul = db.Column(db.String(100))
    aug = db.Column(db.String(100))
    sep = db.Column(db.String(100))
    oct = db.Column(db.String(100))
    nov = db.Column(db.String(100))
    dec = db.Column(db.String(100))



# class report(db.Model):
#     __bind_key__ = 'reports'
#     email = db.Column(db.String(100), primary_key=False)
#     timestamp = db.Column(db.DateTime, nullable=False)

with app.app_context():
    db.create_all()

#@cross_origin()
@app.route('/')
def home():
    return render_template('index.html')


#@cross_origin()
@app.route('/login', methods=['POST'])
def login():
    try:     
        data = request.form
        print(data)
        email=data['email']
        passwd=data['passwd']
        # print(user.query.get(email),type(user.query.get(email)))
        db = user.query.all()
        for i in db:
            if i.email==email and i.passwd==passwd:
                session['email'] = email
                # print('session',session)
                return jsonify({'success':True})
    except Exception as e:
        print(e)
        #return jsonify({'success':e})
        return jsonify({'success':str(e)})
    #return jsonify({'success':False})
    return jsonify({'success':False})


#@cross_origin()
@app.route('/register', methods=['POST'])
def register():
    try:
        #data = request.get_json()
        #print("json",data)
        print("form",request.form)
        data = request.form
        email=data['email']
        passwd=data['passwd']
        name=data['name']
        state=data['state']
        age=data['age']
        gender=data['gender']
        if gender.upper()=="MALE":
            gender=True
        else:
            gender=False
        blank=str([50]*11)
        new_user = user(email=email, passwd=passwd, name=name, state=state, age=age, gender=gender, jan=blank, feb=blank, mar=blank, apr=blank, may=blank, jun=blank, jul=blank, aug=blank, sep=blank, oct=blank, nov=blank, dec=blank)
        db.session.add(new_user)
        db.session.commit()
        return jsonify({'success':True})
    except Exception as e:
        return jsonify({'success':False})



@app.route('/profile', methods=['POST'])
def profile():
    try:
        data = request.form
        email=data['email']
        obj = user.query.get(email)
        ret={
            'success':True,
            'email':obj.email,
            'name':obj.name,
            'state':obj.state,
            'age':obj.age,
            'gender':  'male' if obj.gender==1 else 'female',
            'reports':[obj.jan, obj.feb, obj.mar, obj.apr, obj.may, obj.jun, obj.jul, obj.aug, obj.sep, obj.oct, obj.nov, obj.dec]
        }
        return jsonify(ret)
    except Exception as e:
        return jsonify({'success':e})
    return  jsonify({'success':False})




@app.route('/getstat', methods=['POST'])
def allstates():
    try:
        data = request.form
        state=data['state']
        gender=int(data['gender'])
        if gender==2:
            gender=[True,False]
        elif gender==1:
            gender=[True]
        else:
            gender=[False]
        count=0
        start_age=int(data['start_age'])
        end_age=int(data['end_age'])
        db = user.query.all()
        retarr=[[0]*11]*12
        for user_record in db:
            if (user_record.state==state or state=='all') and user_record.gender in gender and (end_age==-1 or (user_record.age<=end_age and user_record.age>=start_age)):
                count+=1
                
                # Safely parse monthly reports with error handling
                months = [user_record.jan, user_record.feb, user_record.mar, user_record.apr, 
                         user_record.may, user_record.jun, user_record.jul, user_record.aug, 
                         user_record.sep, user_record.oct, user_record.nov, user_record.dec]
                
                for month_idx, month_data in enumerate(months):
                    try:
                        if month_data and month_data != str([50]*11):  # Skip placeholder data
                            report = json.loads(month_data)
                            for metric_idx in range(11):
                                if metric_idx < len(report):
                                    retarr[month_idx][metric_idx] += report[metric_idx]
                    except (json.JSONDecodeError, TypeError, IndexError):
                        # Skip invalid data and continue
                        pass
        
        # Calculate averages if we have data
        if count > 0:
            for month_idx in range(12):
                for metric_idx in range(11):
                    retarr[month_idx][metric_idx] /= count
        else:
            # Return default data if no records found
            retarr = [[50, 55, 45, 60, 52, 48, 58, 54, 49, 51, 53] for _ in range(12)]
        ret={
            'success':True,
            'reports':retarr
        }
        res = make_response(jsonify(ret))
        res.headers['Access-Control-Allow-Origin'] ='*'
        return res
        return jsonify(ret)
    except Exception as e:
        return jsonify({'success':e})
    return  jsonify({'success':False})




@app.route('/profile/edit', methods=['POST'])
def profileedit():
    try:
        data = request.form
        email=data['email']
        name=data['name']
        state=data['state']
        age=data['age']
        gender=data['gender']
        obj = user.query.get(email)
        obj.name=name
        obj.state=state
        obj.age=age
        obj.gender=gender
        ret={
            'success':True
        }
        res = make_response(jsonify(ret))
        res.headers['Access-Control-Allow-Origin'] ='*'
        return res
        return jsonify(ret)
    except:
        return jsonify({'success':False})
    return  jsonify({'success':False})




#@cross_origin()
@app.route('/mental', methods=['POST'])
def mental_predict():
    try:
        print('hi')
        mental_report = request.form.get('mental_report')
        print(mental_report)
        my_string = mental_report
        mental_list = [int(val) if val != '' else -1 for val in my_string.split(",")]
        
        # Identify answered vs skipped questions
        # Note: Frontend sends answer indices (1-4) for answered, 0 for unanswered
        # We need to check if user actually selected an answer (not just default 0)
        
        # First, let's see what the frontend is actually sending
        print(f"DEBUG: Raw mental_list from frontend = {mental_list}")
        
        # Check if this looks like answer indices or actual values
        # If values are 1-4, these are answer indices (not actual answer values)
        # If values are larger (like percentages), these might be processed values
        
        # For now, let's assume: -1 = unanswered, 0-4 = answered index
        answered_indices = [i for i, val in enumerate(mental_list) if val != -1]
        skipped_indices = [i for i, val in enumerate(mental_list) if val == -1]
        completion_rate = len(answered_indices) / len(mental_list) if len(mental_list) > 0 else 0
        
        print(f"DEBUG: mental_list = {mental_list}")
        print(f"DEBUG: answered_indices = {answered_indices}")
        print(f"DEBUG: skipped_indices = {skipped_indices}")
        print(f"DEBUG: completion_rate = {completion_rate}")
        print(f"DEBUG: completion_percentage = {completion_rate * 100:.1f}%")
        
        # Calculate confidence score based on completion rate
        confidence_score = min(0.95, completion_rate + 0.2)  # Base confidence on completion
        
        # Determine analysis type
        analysis_type = 'full' if completion_rate == 1.0 else 'partial'
        
        # Prepare metadata for response
        metadata = {
            'completion_rate': round(completion_rate, 2),
            'confidence_score': round(confidence_score, 2),
            'answered_dimensions': answered_indices,
            'skipped_dimensions': skipped_indices,
            'analysis_type': analysis_type,
            'total_questions': len(mental_list)
        }
        
        # Dimensions mapping (approximate for BSI-53)
        dimensions = [
            (0, 6),   # Somatization (indices 0-5)
            (6, 12),  # OCD
            (12, 18), # Interpersonal Sensitivity
            (18, 24), # Depression
            (24, 30), # Anxiety
            (30, 36), # Hostility
            (36, 42), # Phobic Anxiety
            (42, 48), # Paranoid Ideation
            (48, 53)  # Psychoticism
        ]

        scores = []
        for start, end in dimensions:
            answered_in_dim = [val for val in mental_list[start:end] if val != -1]
            if answered_in_dim:
                # Calculate percentage (max score is 4 per question)
                dim_score = sum(answered_in_dim) / (len(answered_in_dim) * 4) * 100
                scores.append(round(dim_score))
            else:
                scores.append(0) # 0% if none answered

        # The 10th value (index 9) is historically returned by the model but unused in frontend UI (removed by splice)
        scores.append(0)
        
        # The 11th value (index 10) is the overall score
        all_answered = [val for val in mental_list if val != -1]
        overall_score = sum(all_answered) / (len(all_answered) * 4) * 100 if all_answered else 0
        scores.append(round(overall_score))

        mental_prediction_array = np.array([scores])
        mental_prediction = mental_prediction_array
        try:
            email=request.form.get('email')
            print(email)
            if email:  # Only save to database if email is provided (logged-in user)
                obj=user.query.filter_by(
                            email=email).first()
                print(obj)
                if obj != None:
                    predict = json.dumps(mental_prediction.tolist()[0])
                    print(predict)
                    now = datetime.datetime.now()
                    if now.month==1:
                        obj.jan=predict
                    elif now.month==2:
                        obj.feb=predict
                    elif now.month==3:
                        obj.mar=predict
                    elif now.month==4:
                        obj.apr=predict
                    elif now.month==5:
                        obj.may=predict
                    elif now.month==6:
                        obj.jun=predict
                    elif now.month==7:
                        obj.jul=predict
                    elif now.month==8:
                        obj.aug=predict
                    elif now.month==9:
                        obj.sep=predict
                    elif now.month==10:
                        obj.oct=predict
                    elif now.month==11:
                        print('nov')
                        obj.nov=predict
                    elif now.month==12:
                        obj.dec=predict
                    print(obj.nov)
                    db.session.commit()
            else:
                print("Guest user - not saving to database")
        except:
            traceback.print_exc()
        # Return enhanced response with metadata
        response_data = {
            'success': True,
            'mental_report': mental_prediction.tolist(),
            'metadata': metadata
        }
        return jsonify(response_data)
    except:
        return jsonify({'success':False})


if __name__ == "__main__":
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
